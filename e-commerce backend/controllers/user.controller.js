const User = require('../models/user.model');

const getAllUsers = async (req, res) => {
    try {
        const { role } = req.query; 

        let filter = { isDeleted: false };
        if (role) {
            filter.role = role;
        }

        const users = await User.find(filter).select('-password');
        res.status(200).json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const cleanId = id.trim(); 

        const user = await User.findOne({ 
            _id: cleanId, 
            isDeleted: { $ne: true } 
        }).select('-password');

        if (!user) {
            return res.status(404).json({ message: "User not found or has been deleted" });
        }

        res.status(200).json(user);
    } catch (err) {
        if (err.kind === 'ObjectId') {
            return res.status(400).json({ message: "Invalid User ID format" });
        }
        res.status(500).json({ error: err.message });
    }
};


const updateUserRole = async (req, res) => {
    try {
        const { userId } = req.params;
        const { newRole } = req.body; 

        const validRoles = ['user', 'admin', 'superAdmin']; 
        if (!validRoles.includes(newRole)) {
            return res.status(400).json({ message: "Role is invalid." });
        }

        const user = await User.findByIdAndUpdate(
            userId,
            { role: newRole },
            { new: true, runValidators: true }
        ).select('-password');

        if (!user) return res.status(404).json({ message: "User not found" });

        res.status(200).json({ message: `Success! User role updated`, user });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


const deleteUser = async (req, res) => {
    try {
        const { userId } = req.params;
        const requesterRole = req.user.role; 

        const userToKill = await User.findById(userId);
        if (!userToKill) return res.status(404).json({ message: "User not found" });

        if (requesterRole === 'admin') {
            if (userToKill.role !== 'user') {
                return res.status(403).json({ message: "Admin can only delete users, not other admins." });
            }
        } 
       
        if (userId === req.user.id) {
            return res.status(400).json({ message: "You cannot delete yourself!" });
        }

        userToKill.isDeleted = true;
        await userToKill.save();

        res.status(200).json({ message: "User deleted (Soft Delete) successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


module.exports = {
    getAllUsers,
    getUserById,
    updateUserRole,
    deleteUser
};