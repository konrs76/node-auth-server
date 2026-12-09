export const checkOwnerMiddleware = (req, res, next) => {
    const {id} = req.params;
    if (isNaN(Number(id))) {
        return res.status(400).json({message: 'Некорректный ID пользователя' });
    }
     
    if (Number(id) !== Number(req.user.id)) {
        return res.status(403).json({message: 'Нет прав для изменения или удаления чужого профиля'});
    }

    next();
};