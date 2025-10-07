import { useRegisterUserMutation, type RegistrationSchema } from '@/entities';
import { Button, Checkbox, Input, RadioGroup } from '@/shared';
import { useController, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { ROUTES } from '@/shared';

export function RegistrationForm() {
  const { register, handleSubmit, control } = useForm<RegistrationSchema>();
  const navigate = useNavigate();
  const { mutate: registerUser } = useRegisterUserMutation({
    onSuccess: () => {
      navigate(ROUTES.HOME);
    },
  });


  const onSubmit = (data: RegistrationSchema) => {
    registerUser({ ...data, dateOfBirth: new Date(data.dateOfBirth) });
  };

  const {
    field: { onChange: genderOnChange },
  } = useController({
    name: 'gender',
    control,
  });

  const {
    field: { onChange: allowAdvertisingOnChange, value: allowAdvertisingValue },
  } = useController({
    name: 'allowAdvertising',
    control,
    defaultValue: false,
  });

  return (
    <form
      className="flex flex-col gap-3 w-[324px]"
      onSubmit={handleSubmit(onSubmit)}
    >
      <Input className='w-full' {...register('email')} placeholder="Email" type="email" />
      <Input className='w-full' {...register('password')} placeholder="Password" type="password" />
      <Input className='w-full' {...register('firstName')} placeholder="First Name" type="text" />
      <RadioGroup
        groupName="gender"
        onChange={genderOnChange}
        items={[
          { label: 'Male', value: 'male' },
          { label: 'Female', value: 'female' },
        ]}
      />
      <div className="flex items-center gap-2">
        <Checkbox checked={allowAdvertisingValue} onChange={allowAdvertisingOnChange} />
        <label className="text-[11px] text-left">
          Sign up for emails to get updates from Nike on products, offers and
          your Member benefits
        </label>
      </div>
      <Input
        className='w-full'
        {...register('dateOfBirth')}
        placeholder="Date of Birth"
        type="date"
      />
      <Button type="submit">JOIN US</Button>
    </form>
  );
}
