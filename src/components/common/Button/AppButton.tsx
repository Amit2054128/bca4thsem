import {type ButtonProps } from '@base-ui/react/button'
import { Button } from '@/components/ui/button';


interface AppButtonProps extends ButtonProps{
    loading?: boolean;

}

export const AppButton = ({
        loading,
        children,
        ...props
    }:AppButtonProps) =>{
        return (
            <Button
            {...props}
            disabled={loading ||props.disabled}
            
            
            >{loading? "Loading..." : children}</Button>
        )

    }

export default AppButton
