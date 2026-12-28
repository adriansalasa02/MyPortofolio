import styles from './Button.module.css'

interface PropTypes{
    type?:'button'|'submit'|'reset';
    children:string;
    onClick?:()=> void;
    className?:string;
    color?:'primary'|'secondary';
    onMouseOver?:()=>void;
    onMouseOut?:()=>void;
    onMouseEnter?:()=>void;
    onMouseLeave?:()=>void;
    buttonColor?:boolean;

}
const Button = (props:PropTypes)=>{
    const {type='button', children, color='primary', className}=props
    return (
        <button
            className={`${styles.button} ${styles[`button-${color}`]} ${className}`}
            type={type}
            {...props}
            >
            {children}
        </button>
    );
};

export default Button;