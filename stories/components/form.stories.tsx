// Stories for this component, with usage code inline so that Storybook's docs and MCP server show it to people and agents.
import type { Meta, StoryObj } from "@storybook/react-vite"
import { zodResolver } from "@hookform/resolvers/zod"
import { CheckIcon, XIcon } from "lucide-react"
import * as React from "react"
import { Controller, useFieldArray, useForm, useWatch } from "react-hook-form"
import { toast } from "sonner"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSeparator, FieldSet, FieldTitle } from "@/components/ui/field"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputGroupTextarea } from "@/components/ui/input-group"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectSeparator, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

const formSchema = z.object({
  emails: z
    .array(
      z.object({
        address: z.string().email("Enter a valid email address."),
      })
    )
    .min(1, "Add at least one email address.")
    .max(5, "You can add up to 5 email addresses."),
})

const tasks = [
  {
    id: "push",
    label: "Push notifications",
  },
  {
    id: "email",
    label: "Email notifications",
  },
] as const

const formSchema2 = z.object({
  responses: z.boolean(),
  tasks: z
    .array(z.string())
    .min(1, "Please select at least one notification type.")
    .refine(
      (value) => value.every((task) => tasks.some((t) => t.id === task)),
      {
        message: "Invalid notification type selected.",
      }
    ),
})

const addons = [
  {
    id: "analytics",
    title: "Analytics",
    description: "Advanced analytics and reporting",
  },
  {
    id: "backup",
    title: "Backup",
    description: "Automated daily backups",
  },
  {
    id: "support",
    title: "Priority Support",
    description: "24/7 premium customer support",
  },
] as const

const formSchema3 = z.object({
  plan: z
    .string({
      required_error: "Please select a subscription plan",
    })
    .min(1, "Please select a subscription plan")
    .refine((value) => value === "basic" || value === "pro", {
      message: "Invalid plan selection. Please choose Basic or Pro",
    }),
  billingPeriod: z
    .string({
      required_error: "Please select a billing period",
    })
    .min(1, "Please select a billing period"),
  addons: z
    .array(z.string())
    .min(1, "Please select at least one add-on")
    .max(3, "You can select up to 3 add-ons")
    .refine(
      (value) => value.every((addon) => addons.some((a) => a.id === addon)),
      {
        message: "You selected an invalid add-on",
      }
    ),
  emailNotifications: z.boolean(),
})

const formSchema4 = z.object({
  title: z
    .string()
    .min(5, "Bug title must be at least 5 characters.")
    .max(32, "Bug title must be at most 32 characters."),
  description: z
    .string()
    .min(20, "Description must be at least 20 characters.")
    .max(100, "Description must be at most 100 characters."),
})

const formSchema5 = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters.")
    .max(10, "Username must be at most 10 characters.")
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "Username can only contain letters, numbers, and underscores."
    ),
})

const passwordRequirements = [
  {
    id: "length",
    label: "At least 8 characters",
    test: (val: string) => val.length >= 8,
  },
  {
    id: "lowercase",
    label: "One lowercase letter",
    test: (val: string) => /[a-z]/.test(val),
  },
  {
    id: "uppercase",
    label: "One uppercase letter",
    test: (val: string) => /[A-Z]/.test(val),
  },
  { id: "number", label: "One number", test: (val: string) => /\d/.test(val) },
  {
    id: "special",
    label: "One special character",
    test: (val: string) => /[!@#$%^&*(),.?":{}|<>]/.test(val),
  },
]

const formSchema6 = z.object({
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .refine(
      (val) => /[a-z]/.test(val),
      "Password must contain at least one lowercase letter"
    )
    .refine(
      (val) => /[A-Z]/.test(val),
      "Password must contain at least one uppercase letter"
    )
    .refine(
      (val) => /\d/.test(val),
      "Password must contain at least one number"
    )
    .refine(
      (val) => /[!@#$%^&*(),.?":{}|<>]/.test(val),
      "Password must contain at least one special character"
    ),
})

const plans = [
  {
    id: "starter",
    title: "Starter (100K tokens/month)",
    description: "For everyday use with basic features.",
  },
  {
    id: "pro",
    title: "Pro (1M tokens/month)",
    description: "For advanced AI usage with more features.",
  },
  {
    id: "enterprise",
    title: "Enterprise (Unlimited tokens)",
    description: "For large teams and heavy usage.",
  },
] as const

const formSchema7 = z.object({
  plan: z.string().min(1, "You must select a subscription plan to continue."),
})

const spokenLanguages = [
  { label: "English", value: "en" },
  { label: "Spanish", value: "es" },
  { label: "French", value: "fr" },
  { label: "German", value: "de" },
  { label: "Italian", value: "it" },
  { label: "Chinese", value: "zh" },
  { label: "Japanese", value: "ja" },
] as const

const formSchema8 = z.object({
  language: z
    .string()
    .min(1, "Please select your spoken language.")
    .refine((val) => val !== "auto", {
      message:
        "Auto-detection is not allowed. Please select a specific language.",
    }),
})

const formSchema9 = z.object({
  twoFactor: z.boolean().refine((val) => val === true, {
    message: "It is highly recommended to enable two-factor authentication.",
  }),
})

const formSchema10 = z.object({
  about: z
    .string()
    .min(10, "Please provide at least 10 characters.")
    .max(200, "Please keep it under 200 characters."),
})

const meta = {
  title: "Components/Form",
  component: Form,
  subcomponents: { FormItem, FormLabel, FormControl, FormDescription, FormMessage, FormField },
  parameters: {
    docs: { description: { component: "React Hook Form wrapper that connects labels, controls and validation messages." } },
  },
} satisfies Meta

export default meta
// These stories use render functions only, so args are not typed.
type Story = StoryObj

export const RhfArray: Story = {
  name: "Rhf Array",
  tags: ["!dev"],
  render: function FormRhfArray() {
    const form = useForm<z.infer<typeof formSchema>>({
      resolver: zodResolver(formSchema),
      defaultValues: {
        emails: [{ address: "" }, { address: "" }],
      },
    })

    const { fields, append, remove } = useFieldArray({
      control: form.control,
      name: "emails",
    })

    function onSubmit(data: z.infer<typeof formSchema>) {
      toast("You submitted the following values:", {
        description: (
          <pre className="mt-2 w-[320px] overflow-x-auto rounded-md bg-code p-4 text-code-foreground">
            <code>{JSON.stringify(data, null, 2)}</code>
          </pre>
        ),
        position: "bottom-right",
        classNames: {
          content: "flex flex-col gap-2",
        },
        style: {
          "--border-radius": "var(--radius-xl)",
        } as React.CSSProperties,
      })
    }

    return (
      <Card className="w-full sm:max-w-md">
        <CardHeader className="border-b">
          <CardTitle>Contact Emails</CardTitle>
          <CardDescription>Manage your contact email addresses.</CardDescription>
        </CardHeader>
        <CardContent>
          <form id="form-rhf-array" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldSet className="gap-4">
              <FieldLegend variant="label">Email Addresses</FieldLegend>
              <FieldDescription>
                Add up to 5 email addresses where we can contact you.
              </FieldDescription>
              <FieldGroup className="gap-4">
                {fields.map((field, index) => (
                  <Controller
                    key={field.id}
                    name={`emails.${index}.address`}
                    control={form.control}
                    render={({ field: controllerField, fieldState }) => (
                      <Field
                        orientation="horizontal"
                        data-invalid={fieldState.invalid}
                      >
                        <FieldContent>
                          <InputGroup>
                            <InputGroupInput
                              {...controllerField}
                              id={`form-rhf-array-email-${index}`}
                              aria-invalid={fieldState.invalid}
                              placeholder="name@example.com"
                              type="email"
                              autoComplete="email"
                            />
                            {fields.length > 1 && (
                              <InputGroupAddon align="inline-end">
                                <InputGroupButton
                                  type="button"
                                  variant="ghost"
                                  size="icon-xs"
                                  onClick={() => remove(index)}
                                  aria-label={`Remove email ${index + 1}`}
                                >
                                  <XIcon />
                                </InputGroupButton>
                              </InputGroupAddon>
                            )}
                          </InputGroup>
                          {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                          )}
                        </FieldContent>
                      </Field>
                    )}
                  />
                ))}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => append({ address: "" })}
                  disabled={fields.length >= 5}
                >
                  Add Email Address
                </Button>
              </FieldGroup>
              {form.formState.errors.emails?.root && (
                <FieldError errors={[form.formState.errors.emails.root]} />
              )}
            </FieldSet>
          </form>
        </CardContent>
        <CardFooter className="border-t">
          <Field orientation="horizontal">
            <Button type="button" variant="outline" onClick={() => form.reset()}>
              Reset
            </Button>
            <Button type="submit" form="form-rhf-array">
              Save
            </Button>
          </Field>
        </CardFooter>
      </Card>
    )
  },
}

export const RhfCheckbox: Story = {
  name: "Rhf Checkbox",
  tags: ["!dev"],
  render: function FormRhfCheckbox() {
    const form = useForm<z.infer<typeof formSchema2>>({
      resolver: zodResolver(formSchema2),
      defaultValues: {
        responses: true,
        tasks: [],
      },
    })

    function onSubmit(data: z.infer<typeof formSchema2>) {
      toast("You submitted the following values:", {
        description: (
          <pre className="mt-2 w-[320px] overflow-x-auto rounded-md bg-code p-4 text-code-foreground">
            <code>{JSON.stringify(data, null, 2)}</code>
          </pre>
        ),
        position: "bottom-right",
        classNames: {
          content: "flex flex-col gap-2",
        },
        style: {
          "--border-radius": "var(--radius-xl)",
        } as React.CSSProperties,
      })
    }

    return (
      <Card className="w-full sm:max-w-md">
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Manage your notification preferences.</CardDescription>
        </CardHeader>
        <CardContent>
          <form id="form-rhf-checkbox" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="responses"
                control={form.control}
                render={({ field, fieldState }) => (
                  <div>
                    <FieldSet data-invalid={fieldState.invalid}>
                      <FieldLegend variant="label">Responses</FieldLegend>
                      <FieldDescription>
                        Get notified for requests that take time, like research or
                        image generation.
                      </FieldDescription>
                      <FieldGroup data-slot="checkbox-group">
                        <Field orientation="horizontal">
                          <Checkbox
                            id="form-rhf-checkbox-responses"
                            name={field.name}
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            disabled
                          />
                          <FieldLabel
                            htmlFor="form-rhf-checkbox-responses"
                            className="font-normal"
                          >
                            Push notifications
                          </FieldLabel>
                        </Field>
                      </FieldGroup>
                    </FieldSet>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </div>
                )}
              />
              <FieldSeparator />
              <Controller
                name="tasks"
                control={form.control}
                render={({ field, fieldState }) => (
                  <FieldGroup>
                    <FieldSet data-invalid={fieldState.invalid}>
                      <FieldLegend variant="label">Tasks</FieldLegend>
                      <FieldDescription>
                        Get notified when tasks you&apos;ve created have updates.
                      </FieldDescription>
                      <FieldGroup data-slot="checkbox-group">
                        {tasks.map((task) => (
                          <Field
                            key={task.id}
                            orientation="horizontal"
                            data-invalid={fieldState.invalid}
                          >
                            <Checkbox
                              id={`form-rhf-checkbox-${task.id}`}
                              name={field.name}
                              aria-invalid={fieldState.invalid}
                              checked={field.value.includes(task.id)}
                              onCheckedChange={(checked) => {
                                const newValue = checked
                                  ? [...field.value, task.id]
                                  : field.value.filter(
                                      (value) => value !== task.id
                                    )
                                field.onChange(newValue)
                              }}
                            />
                            <FieldLabel
                              htmlFor={`form-rhf-checkbox-${task.id}`}
                              className="font-normal"
                            >
                              {task.label}
                            </FieldLabel>
                          </Field>
                        ))}
                      </FieldGroup>
                    </FieldSet>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </FieldGroup>
                )}
              />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter>
          <Field orientation="horizontal">
            <Button type="button" variant="outline" onClick={() => form.reset()}>
              Reset
            </Button>
            <Button type="submit" form="form-rhf-checkbox">
              Save
            </Button>
          </Field>
        </CardFooter>
      </Card>
    )
  },
}

export const RhfComplex: Story = {
  name: "Rhf Complex",
  tags: ["!dev"],
  render: function FormRhfComplex() {
    const form = useForm<z.infer<typeof formSchema3>>({
      resolver: zodResolver(formSchema3),
      defaultValues: {
        plan: "basic",
        billingPeriod: "",
        addons: [],
        emailNotifications: false,
      },
    })

    function onSubmit(data: z.infer<typeof formSchema3>) {
      toast("You submitted the following values:", {
        description: (
          <pre className="mt-2 w-[320px] overflow-x-auto rounded-md bg-code p-4 text-code-foreground">
            <code>{JSON.stringify(data, null, 2)}</code>
          </pre>
        ),
        position: "bottom-right",
        classNames: {
          content: "flex flex-col gap-2",
        },
        style: {
          "--border-radius": "var(--radius-xl)",
        } as React.CSSProperties,
      })
    }

    return (
      <Card className="w-full max-w-sm">
        <CardHeader className="border-b">
          <CardTitle>You&apos;re almost there!</CardTitle>
          <CardDescription>
            Choose your subscription plan and billing period.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form id="form-rhf-complex" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="plan"
                control={form.control}
                render={({ field, fieldState }) => {
                  const isInvalid = fieldState.invalid
                  return (
                    <FieldSet data-invalid={isInvalid}>
                      <FieldLegend variant="label">Subscription Plan</FieldLegend>
                      <FieldDescription>
                        Choose your subscription plan.
                      </FieldDescription>
                      <RadioGroup
                        name={field.name}
                        value={field.value}
                        onValueChange={field.onChange}
                        aria-invalid={isInvalid}
                      >
                        <FieldLabel htmlFor="form-rhf-complex-basic">
                          <Field orientation="horizontal">
                            <FieldContent>
                              <FieldTitle>Basic</FieldTitle>
                              <FieldDescription>
                                For individuals and small teams
                              </FieldDescription>
                            </FieldContent>
                            <RadioGroupItem
                              value="basic"
                              id="form-rhf-complex-basic"
                            />
                          </Field>
                        </FieldLabel>
                        <FieldLabel htmlFor="form-rhf-complex-pro">
                          <Field orientation="horizontal">
                            <FieldContent>
                              <FieldTitle>Pro</FieldTitle>
                              <FieldDescription>
                                For businesses with higher demands
                              </FieldDescription>
                            </FieldContent>
                            <RadioGroupItem
                              value="pro"
                              id="form-rhf-complex-pro"
                            />
                          </Field>
                        </FieldLabel>
                      </RadioGroup>
                      {isInvalid && <FieldError errors={[fieldState.error]} />}
                    </FieldSet>
                  )
                }}
              />
              <FieldSeparator />
              <Controller
                name="billingPeriod"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-complex-billingPeriod">
                      Billing Period
                    </FieldLabel>
                    <Select
                      name={field.name}
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger
                        id="form-rhf-complex-billingPeriod"
                        aria-invalid={fieldState.invalid}
                      >
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="yearly">Yearly</SelectItem>
                      </SelectContent>
                    </Select>
                    <FieldDescription>
                      Choose how often you want to be billed.
                    </FieldDescription>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <FieldSeparator />
              <Controller
                name="addons"
                control={form.control}
                render={({ field, fieldState }) => (
                  <FieldSet>
                    <FieldLegend>Add-ons</FieldLegend>
                    <FieldDescription>
                      Select additional features you&apos;d like to include.
                    </FieldDescription>
                    <FieldGroup data-slot="checkbox-group">
                      {addons.map((addon) => (
                        <Field
                          key={addon.id}
                          orientation="horizontal"
                          data-invalid={fieldState.invalid}
                        >
                          <Checkbox
                            id={`form-rhf-complex-${addon.id}`}
                            name={field.name}
                            aria-invalid={fieldState.invalid}
                            checked={field.value.includes(addon.id)}
                            onCheckedChange={(checked) => {
                              const newValue = checked
                                ? [...field.value, addon.id]
                                : field.value.filter(
                                    (value) => value !== addon.id
                                  )
                              field.onChange(newValue)
                              field.onBlur()
                            }}
                          />
                          <FieldContent>
                            <FieldLabel htmlFor={`form-rhf-complex-${addon.id}`}>
                              {addon.title}
                            </FieldLabel>
                            <FieldDescription>
                              {addon.description}
                            </FieldDescription>
                          </FieldContent>
                        </Field>
                      ))}
                    </FieldGroup>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </FieldSet>
                )}
              />
              <FieldSeparator />
              <Controller
                name="emailNotifications"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field
                    orientation="horizontal"
                    data-invalid={fieldState.invalid}
                  >
                    <FieldContent>
                      <FieldLabel htmlFor="form-rhf-complex-emailNotifications">
                        Email Notifications
                      </FieldLabel>
                      <FieldDescription>
                        Receive email updates about your subscription
                      </FieldDescription>
                    </FieldContent>
                    <Switch
                      id="form-rhf-complex-emailNotifications"
                      name={field.name}
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter className="border-t">
          <Field>
            <Button type="submit" form="form-rhf-complex">
              Save Preferences
            </Button>
            <Button type="button" variant="outline" onClick={() => form.reset()}>
              Reset
            </Button>
          </Field>
        </CardFooter>
      </Card>
    )
  },
}

export const RhfDemo: Story = {
  name: "Rhf Demo",
  tags: ["!dev"],
  render: function BugReportForm() {
    const form = useForm<z.infer<typeof formSchema4>>({
      resolver: zodResolver(formSchema4),
      defaultValues: {
        title: "",
        description: "",
      },
    })

    function onSubmit(data: z.infer<typeof formSchema4>) {
      toast("You submitted the following values:", {
        description: (
          <pre className="mt-2 w-[320px] overflow-x-auto rounded-md bg-code p-4 text-code-foreground">
            <code>{JSON.stringify(data, null, 2)}</code>
          </pre>
        ),
        position: "bottom-right",
        classNames: {
          content: "flex flex-col gap-2",
        },
        style: {
          "--border-radius": "var(--radius-xl)",
        } as React.CSSProperties,
      })
    }

    return (
      <Card className="w-full sm:max-w-md">
        <CardHeader>
          <CardTitle>Bug Report</CardTitle>
          <CardDescription>
            Help us improve by reporting bugs you encounter.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="title"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-demo-title">
                      Bug Title
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-demo-title"
                      aria-invalid={fieldState.invalid}
                      placeholder="Login button not working on mobile"
                      autoComplete="off"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="description"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-demo-description">
                      Description
                    </FieldLabel>
                    <InputGroup>
                      <InputGroupTextarea
                        {...field}
                        id="form-rhf-demo-description"
                        placeholder="I'm having an issue with the login button on mobile."
                        rows={6}
                        className="min-h-24 resize-none"
                        aria-invalid={fieldState.invalid}
                      />
                      <InputGroupAddon align="block-end">
                        <InputGroupText className="tabular-nums">
                          {field.value.length}/100 characters
                        </InputGroupText>
                      </InputGroupAddon>
                    </InputGroup>
                    <FieldDescription>
                      Include steps to reproduce, expected behavior, and what
                      actually happened.
                    </FieldDescription>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter>
          <Field orientation="horizontal">
            <Button type="button" variant="outline" onClick={() => form.reset()}>
              Reset
            </Button>
            <Button type="submit" form="form-rhf-demo">
              Submit
            </Button>
          </Field>
        </CardFooter>
      </Card>
    )
  },
}

export const RhfInput: Story = {
  name: "Rhf Input",
  tags: ["!dev"],
  render: function FormRhfInput() {
    const form = useForm<z.infer<typeof formSchema5>>({
      resolver: zodResolver(formSchema5),
      defaultValues: {
        username: "",
      },
    })

    function onSubmit(data: z.infer<typeof formSchema5>) {
      toast("You submitted the following values:", {
        description: (
          <pre className="mt-2 w-[320px] overflow-x-auto rounded-md bg-code p-4 text-code-foreground">
            <code>{JSON.stringify(data, null, 2)}</code>
          </pre>
        ),
        position: "bottom-right",
        classNames: {
          content: "flex flex-col gap-2",
        },
        style: {
          "--border-radius": "var(--radius-xl)",
        } as React.CSSProperties,
      })
    }

    return (
      <Card className="w-full sm:max-w-md">
        <CardHeader>
          <CardTitle>Profile Settings</CardTitle>
          <CardDescription>
            Update your profile information below.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form id="form-rhf-input" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="username"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-input-username">
                      Username
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-input-username"
                      aria-invalid={fieldState.invalid}
                      placeholder="shadcn"
                      autoComplete="username"
                    />
                    <FieldDescription>
                      This is your public display name. Must be between 3 and 10
                      characters. Must only contain letters, numbers, and
                      underscores.
                    </FieldDescription>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter>
          <Field orientation="horizontal">
            <Button type="button" variant="outline" onClick={() => form.reset()}>
              Reset
            </Button>
            <Button type="submit" form="form-rhf-input">
              Save
            </Button>
          </Field>
        </CardFooter>
      </Card>
    )
  },
}

export const RhfPassword: Story = {
  name: "Rhf Password",
  tags: ["!dev"],
  render: function FormRhfPassword() {
    const form = useForm<z.infer<typeof formSchema6>>({
      resolver: zodResolver(formSchema6),
      defaultValues: {
        password: "",
      },
    })

    const password = useWatch({
      control: form.control,
      name: "password",
    })

    // Calculate password strength.
    const metRequirements = passwordRequirements.filter((req) =>
      req.test(password || "")
    )
    const strengthPercentage =
      (metRequirements.length / passwordRequirements.length) * 100

    // Determine strength level and color.
    const getStrengthColor = () => {
      if (strengthPercentage === 0) return "bg-neutral-200"
      if (strengthPercentage <= 40) return "bg-red-500"
      if (strengthPercentage <= 80) return "bg-yellow-500"
      return "bg-green-500"
    }

    const allRequirementsMet =
      metRequirements.length === passwordRequirements.length

    function onSubmit(data: z.infer<typeof formSchema6>) {
      toast("You submitted the following values:", {
        description: (
          <pre className="mt-2 w-[320px] overflow-x-auto rounded-md bg-code p-4 text-code-foreground">
            <code>{JSON.stringify(data, null, 2)}</code>
          </pre>
        ),
        position: "bottom-right",
        classNames: {
          content: "flex flex-col gap-2",
        },
        style: {
          "--border-radius": "var(--radius-xl)",
        } as React.CSSProperties,
      })
    }

    return (
      <Card className="w-full sm:max-w-md">
        <CardHeader className="border-b">
          <CardTitle>Create Password</CardTitle>
          <CardDescription>
            Choose a strong password to secure your account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form id="form-rhf-password" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="password"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-password-input">
                      Password
                    </FieldLabel>
                    <InputGroup>
                      <InputGroupInput
                        {...field}
                        id="form-rhf-password-input"
                        type="password"
                        placeholder="Enter your password"
                        aria-invalid={fieldState.invalid}
                        autoComplete="new-password"
                      />
                      <InputGroupAddon align="inline-end">
                        <CheckIcon
                          className={
                            allRequirementsMet
                              ? "text-green-500"
                              : "text-muted-foreground"
                          }
                        />
                      </InputGroupAddon>
                    </InputGroup>

                    {/* Password strength meter. */}
                    <div className="space-y-2">
                      <Progress
                        value={strengthPercentage}
                        className={getStrengthColor()}
                      />

                      {/* Requirements list. */}
                      <div className="space-y-1.5">
                        {passwordRequirements.map((requirement) => {
                          const isMet = requirement.test(password || "")
                          return (
                            <div
                              key={requirement.id}
                              className="flex items-center gap-2 text-sm"
                            >
                              <CheckIcon
                                className={
                                  isMet
                                    ? "size-4 text-green-500"
                                    : "size-4 text-muted-foreground"
                                }
                              />
                              <span
                                className={
                                  isMet
                                    ? "text-foreground"
                                    : "text-muted-foreground"
                                }
                              >
                                {requirement.label}
                              </span>
                            </div>
                          )
                        })}
                      </div>
                    </div>

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter className="border-t">
          <Field>
            <Button type="submit" form="form-rhf-password">
              Create Password
            </Button>
            <Button type="button" variant="outline" onClick={() => form.reset()}>
              Reset
            </Button>
          </Field>
        </CardFooter>
      </Card>
    )
  },
}

export const RhfRadiogroup: Story = {
  name: "Rhf Radiogroup",
  tags: ["!dev"],
  render: function FormRhfRadioGroup() {
    const form = useForm<z.infer<typeof formSchema7>>({
      resolver: zodResolver(formSchema7),
      defaultValues: {
        plan: "",
      },
    })

    function onSubmit(data: z.infer<typeof formSchema7>) {
      toast("You submitted the following values:", {
        description: (
          <pre className="mt-2 w-[320px] overflow-x-auto rounded-md bg-code p-4 text-code-foreground">
            <code>{JSON.stringify(data, null, 2)}</code>
          </pre>
        ),
        position: "bottom-right",
        classNames: {
          content: "flex flex-col gap-2",
        },
        style: {
          "--border-radius": "var(--radius-xl)",
        } as React.CSSProperties,
      })
    }

    return (
      <Card className="w-full sm:max-w-md">
        <CardHeader>
          <CardTitle>Subscription Plan</CardTitle>
          <CardDescription>
            See pricing and features for each plan.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form id="form-rhf-radiogroup" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="plan"
                control={form.control}
                render={({ field, fieldState }) => (
                  <FieldSet data-invalid={fieldState.invalid}>
                    <FieldLegend>Plan</FieldLegend>
                    <FieldDescription>
                      You can upgrade or downgrade your plan at any time.
                    </FieldDescription>
                    <RadioGroup
                      name={field.name}
                      value={field.value}
                      onValueChange={field.onChange}
                      aria-invalid={fieldState.invalid}
                    >
                      {plans.map((plan) => (
                        <FieldLabel
                          key={plan.id}
                          htmlFor={`form-rhf-radiogroup-${plan.id}`}
                        >
                          <Field
                            orientation="horizontal"
                            data-invalid={fieldState.invalid}
                          >
                            <FieldContent>
                              <FieldTitle>{plan.title}</FieldTitle>
                              <FieldDescription>
                                {plan.description}
                              </FieldDescription>
                            </FieldContent>
                            <RadioGroupItem
                              value={plan.id}
                              id={`form-rhf-radiogroup-${plan.id}`}
                              aria-invalid={fieldState.invalid}
                            />
                          </Field>
                        </FieldLabel>
                      ))}
                    </RadioGroup>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </FieldSet>
                )}
              />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter>
          <Field orientation="horizontal">
            <Button type="button" variant="outline" onClick={() => form.reset()}>
              Reset
            </Button>
            <Button type="submit" form="form-rhf-radiogroup">
              Save
            </Button>
          </Field>
        </CardFooter>
      </Card>
    )
  },
}

export const RhfSelect: Story = {
  name: "Rhf Select",
  tags: ["!dev"],
  render: function FormRhfSelect() {
    const form = useForm<z.infer<typeof formSchema8>>({
      resolver: zodResolver(formSchema8),
      defaultValues: {
        language: "",
      },
    })

    function onSubmit(data: z.infer<typeof formSchema8>) {
      toast("You submitted the following values:", {
        description: (
          <pre className="mt-2 w-[320px] overflow-x-auto rounded-md bg-code p-4 text-code-foreground">
            <code>{JSON.stringify(data, null, 2)}</code>
          </pre>
        ),
        position: "bottom-right",
        classNames: {
          content: "flex flex-col gap-2",
        },
        style: {
          "--border-radius": "var(--radius-xl)",
        } as React.CSSProperties,
      })
    }

    return (
      <Card className="w-full sm:max-w-lg">
        <CardHeader>
          <CardTitle>Language Preferences</CardTitle>
          <CardDescription>
            Select your preferred spoken language.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form id="form-rhf-select" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="language"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field
                    orientation="responsive"
                    data-invalid={fieldState.invalid}
                  >
                    <FieldContent>
                      <FieldLabel htmlFor="form-rhf-select-language">
                        Spoken Language
                      </FieldLabel>
                      <FieldDescription>
                        For best results, select the language you speak.
                      </FieldDescription>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </FieldContent>
                    <Select
                      name={field.name}
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger
                        id="form-rhf-select-language"
                        aria-invalid={fieldState.invalid}
                        className="min-w-[120px]"
                      >
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent position="item-aligned">
                        <SelectItem value="auto">Auto</SelectItem>
                        <SelectSeparator />
                        {spokenLanguages.map((language) => (
                          <SelectItem key={language.value} value={language.value}>
                            {language.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                )}
              />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter>
          <Field orientation="horizontal">
            <Button type="button" variant="outline" onClick={() => form.reset()}>
              Reset
            </Button>
            <Button type="submit" form="form-rhf-select">
              Save
            </Button>
          </Field>
        </CardFooter>
      </Card>
    )
  },
}

export const RhfSwitch: Story = {
  name: "Rhf Switch",
  tags: ["!dev"],
  render: function FormRhfSwitch() {
    const form = useForm<z.infer<typeof formSchema9>>({
      resolver: zodResolver(formSchema9),
      defaultValues: {
        twoFactor: false,
      },
    })

    function onSubmit(data: z.infer<typeof formSchema9>) {
      toast("You submitted the following values:", {
        description: (
          <pre className="mt-2 w-[320px] overflow-x-auto rounded-md bg-code p-4 text-code-foreground">
            <code>{JSON.stringify(data, null, 2)}</code>
          </pre>
        ),
        position: "bottom-right",
        classNames: {
          content: "flex flex-col gap-2",
        },
        style: {
          "--border-radius": "var(--radius-xl)",
        } as React.CSSProperties,
      })
    }

    return (
      <Card className="w-full sm:max-w-md">
        <CardHeader>
          <CardTitle>Security Settings</CardTitle>
          <CardDescription>
            Manage your account security preferences.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form id="form-rhf-switch" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="twoFactor"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field
                    orientation="horizontal"
                    data-invalid={fieldState.invalid}
                  >
                    <FieldContent>
                      <FieldLabel htmlFor="form-rhf-switch-twoFactor">
                        Multi-factor authentication
                      </FieldLabel>
                      <FieldDescription>
                        Enable multi-factor authentication to secure your account.
                      </FieldDescription>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </FieldContent>
                    <Switch
                      id="form-rhf-switch-twoFactor"
                      name={field.name}
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      aria-invalid={fieldState.invalid}
                    />
                  </Field>
                )}
              />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter>
          <Field orientation="horizontal">
            <Button type="button" variant="outline" onClick={() => form.reset()}>
              Reset
            </Button>
            <Button type="submit" form="form-rhf-switch">
              Save
            </Button>
          </Field>
        </CardFooter>
      </Card>
    )
  },
}

export const RhfTextarea: Story = {
  name: "Rhf Textarea",
  tags: ["!dev"],
  render: function FormRhfTextarea() {
    const form = useForm<z.infer<typeof formSchema10>>({
      resolver: zodResolver(formSchema10),
      defaultValues: {
        about: "",
      },
    })

    function onSubmit(data: z.infer<typeof formSchema10>) {
      toast("You submitted the following values:", {
        description: (
          <pre className="mt-2 w-[320px] overflow-x-auto rounded-md bg-code p-4 text-code-foreground">
            <code>{JSON.stringify(data, null, 2)}</code>
          </pre>
        ),
        position: "bottom-right",
        classNames: {
          content: "flex flex-col gap-2",
        },
        style: {
          "--border-radius": "var(--radius-xl)",
        } as React.CSSProperties,
      })
    }

    return (
      <Card className="w-full sm:max-w-md">
        <CardHeader>
          <CardTitle>Personalization</CardTitle>
          <CardDescription>
            Customize your experience by telling us more about yourself.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form id="form-rhf-textarea" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="about"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-textarea-about">
                      More about you
                    </FieldLabel>
                    <Textarea
                      {...field}
                      id="form-rhf-textarea-about"
                      aria-invalid={fieldState.invalid}
                      placeholder="I'm a software engineer..."
                      className="min-h-[120px]"
                    />
                    <FieldDescription>
                      Tell us more about yourself. This will be used to help us
                      personalize your experience.
                    </FieldDescription>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter>
          <Field orientation="horizontal">
            <Button type="button" variant="outline" onClick={() => form.reset()}>
              Reset
            </Button>
            <Button type="submit" form="form-rhf-textarea">
              Save
            </Button>
          </Field>
        </CardFooter>
      </Card>
    )
  },
}
