import { listQuotesData1, listQuotesData2, listQuotesData3 } from "./quoteData";

const fetchQuoteData = (method, body)  => {
    if(method === "get"){
        switch (body.page){
            case 1:
                return listQuotesData1;
            case 2:
                return listQuotesData2;
            case 3:
                return listQuotesData3;
            default:
                return listQuotesData1;
        }
    }else {
        return "Method is not support"
    }
}

export default fetchQuoteData;