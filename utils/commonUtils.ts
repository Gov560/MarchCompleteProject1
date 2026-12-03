import cryptoJs from 'crypto-js'

export default class CommonUtils {

    private secretKey : string;

    constructor() {
        if(process.env.SECRET_KEY){
            this.secretKey = process.env.SECRET_KEY;
        }else {
            throw new Error("Please provide Secret key while starting the execution")
        }
    }

    //provide encrypted data from string
    public encryptData(data:string){
        const encryptedData = cryptoJs.AES.encrypt(data,this.secretKey).toString();
        console.log(encryptedData)
        return encryptedData
    }

    //provide Decrypted
    public decryptData(encdata:string){
        const decryptedData = cryptoJs.AES.decrypt(encdata,this.secretKey).toString(cryptoJs.enc.Utf8);
        return decryptedData;
    }
}