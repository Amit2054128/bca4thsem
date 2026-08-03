import { Input } from '@/components/ui/input'
import { useCounter } from '../hooks/useCounter'
import { AppButton } from '@/components/common/Button'



export default function Counter() {
    const counterState =  useCounter()

  return (
        <div>
            <div>Counter: {counterState.count}</div>
            <div>
                <AppButton  variant = "destructive"  onClick={counterState.increment} >+</AppButton>
            </div>

             <div>
                <AppButton  variant = "destructive"  onClick={counterState.decrement} >-</AppButton>
                
            </div>

             <div>
                <Input></Input>
            </div>

        </div>
  )
}
