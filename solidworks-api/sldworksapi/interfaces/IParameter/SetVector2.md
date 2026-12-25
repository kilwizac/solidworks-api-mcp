---
type: method
interface: IParameter
member: SetVector2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# IParameter.SetVector2

Sets the vector values of a named configuration option parameter.

## Signature

```csharp
System.Boolean SetVector2(System.Double X, System.Double Y, System.Double Z, System.Int32 ConfigurationOption, System.String ConfigurationName)
```

## Parameters

- `X` (System.Double): x value to store for the named configuration option
- `Y` (System.Double): y value to store for the named configuration option
- `Z` (System.Double): z value to store for the named configuration option
- `ConfigurationOption` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `ConfigurationName` (System.String): Name of the configuration

## Return Value

True if successful, false if not

## Remarks

The ConfigurationName argument is:
- Not required if ConfigurationOption is set to swThisConfiguration = 1 or swAllConfiguration = 2.
- Required if ConfigurationOption is set to swSpecifyConfiguration = 3.

Set the ConfigurationOption argument to swAllConfiguration = 2 for Drawing Docs as they do not have configurations.

## See Also

- `IParameter.GetVector`
- `IParameter.GetVectorVB`
