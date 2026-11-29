class reportController{

    async getUserReport(req, res){
         const userId = req.params.userId;
         if(userId == 5){
            res.status(200).json({
                status : "success",
                message : "Report fetched successfully",
                data : {    
                    colorBlindness : "Yes",
                    colorBlindnessType : "Red-Green Color Blindness",
                    colorBlindnessSeverity : "Moderate"
                }
            });
        }else{
            res.status(404).json({
                status : "error",
                message : "Report not found for the given userId"
            });
        }
        
    }

}
export default new reportController();