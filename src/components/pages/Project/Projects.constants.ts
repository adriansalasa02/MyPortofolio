import Fingerprint from '../../../assets/Fingerprint.jpg';
import Payroll from '../../../assets/Payroll.png';
import MorningBriefing from '../../../assets/MorningBriefing.png';
import WallBoard from '../../../assets/BoardInfo.jpg';
import EnhanceWeb from '../../../assets/EnhancedWeb.png';
import Coffee from '../../../assets/CoffeeShop.png';
import Arrow from '../../../assets/roundArrow2.svg';

const projects=[
        {id:'1',name:'Absent Software', description:'Aplikasi Absent Software untuk memudahkan absensi harian karyawan',             
            image_url:Fingerprint, logo: Arrow, proj_url:''},
        {id:'2',name:'Payroll Software', 
         description:'Aplikasi payroll untuk perhitungan gaji bulanan karyawan', image_url:Payroll, logo: Arrow, proj_url:''},
        {id:'3',name:'Morning Briefing', 
         description:'Aplikasi Morning Briefing untuk mengirim pesan berupa kode unik dari LED', image_url:MorningBriefing, 
         logo: Arrow, proj_url:''},
        {id:'4',name:'Wallboard Info', description:'Develop Aplikasi untuk menampilkan informasi reward', image_url:WallBoard, 
        logo: Arrow, proj_url:''},
        {id:'5',name:'Web Avantee[enhanced]', description:'Enhance Web Avantee untuk menu borrower', image_url:EnhanceWeb, 
        logo: Arrow, proj_url:''},
        {id:'6',name:'Online Cafe', description:'Web pembelian kopi & snack online', image_url:Coffee, logo: Arrow, 
        proj_url:'https://adriansalasa02.github.io/My-Cafe/'}
               
 ]

export {projects}