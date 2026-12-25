---
type: method
interface: IParameter
member: SetStringValue2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IParameter.SetStringValue2

Sets the double or integer value of a named configuration option parameter.

## Signature

```csharp
System.Boolean SetStringValue2(System.String StringValue, System.Int32 ConfigurationOption, System.String ConfigurationName)
```

## Parameters

- `StringValue` (System.String): Value to store for the named configuration option
- `ConfigurationOption` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `ConfigurationName` (System.String): Name of the configuration

## Return Value

True if successful, false if not

## Remarks

The ConfigurationName argument is:
- Not required if ConfigurationOption is set to swThisConfiguration = 1 or swAllConfiguration = 2.
- Required if ConfigurationOption is set to swSpecifyConfiguration =3.

Set ConfigurationOption to swAllConfiguration = 2 for drawing documents because they do not have configurations.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Create Attribute (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Attribute_Example_VB.htm)
- [Delete Attribute (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Attribute_Example_CSharp.htm)
- [Delete Attribute (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Attribute_Example_VBNET.htm)
- [Delete Attribute (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Attribute_Example_VB.htm)

## See Also

- `IParameter.GetStringValue`
