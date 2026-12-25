---
type: method
interface: IDimension
member: SetUserValueIn2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 1998Plus
categories: [dimensions, documents, ui]
---

# IDimension.SetUserValueIn2

Sets the value of this dimension in the units of the specified document.

## Signature

```csharp
System.Int32 SetUserValueIn2(System.Object Doc, System.Double NewValue, System.Int32 WhichConfigurations)
```

## Parameters

- `Doc` (System.Object): Document whose units you want to use
- `NewValue` (System.Double): Value for this dimension in the units of the Doc argument
- `WhichConfigurations` (System.Int32): Configurations to set this value in as defined in swSetValueInConfiguration_e

## Return Value

Success indicator as defined in swSetValueReturnStatus_e

## Remarks

The WhichConfigs argument is equivalent to the Change Parameter dialog in the SOLIDWORKS Design user interface, which gives the user the option of having the value set in all configurations or the current configuration. If there is one configuration in the part, SOLIDWORKS ignores this argument.

This method allows you to change the value of a read-only dimension. You can use IDimension::ReadOnly to determine if a dimension is read-only.

## Availability

SOLIDWORKS 98Plus, datecode 1999005

## See Also

- `IDimension.GetSystemValue3`
- `IDimension.GetUserValueIn`
- `IDimension.GetValue3`
- `IDimension.IGetSystemValue3`
- `IDimension.IGetUserValueIn2`
- `IDimension.IGetValue3`
- `IDimension.ISetSystemValue3`
- `IDimension.ISetUserValueIn3`
- `IDimension.ISetValue3`
- `IDimension.SetSystemValue3`
- `IDimension.SetValue3`
