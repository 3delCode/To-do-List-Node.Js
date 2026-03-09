const validateTask = (data) => {
    const { title } = data;

    if (!title) {
        return 'Task title is required';
    }

    if (typeof title !== 'string') {
        return 'Task title must be a string';
    }

    if (title.trim().length < 3) {
        return 'Task title must be at least 3 characters';
    }

    if (title.trim().length > 255) {
        return 'Task title must not exceed 255 characters';
    }

    return null; // لا يوجد أخطاء
};

const validateId = (id) => {
    const numId = Number(id);
    return !isNaN(numId) && numId > 0 && Number.isInteger(numId);
};

module.exports = {
    validateTask,
    validateId
};