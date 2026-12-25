---
type: method
interface: IComponent2
member: SetSuppression2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP4
categories: [assemblies]
---

# IComponent2.SetSuppression2

Sets the suppression state of this component.

## Signature

```csharp
System.Int32 SetSuppression2(System.Int32 State)
```

## Parameters

- `State` (System.Int32): Suppression state of this component as defined in swComponentSuppressionState_e

## Return Value

Status as defined in swSuppressionError_e

## Remarks

SOLIDWORKS does not allow suppressing components while a PropertyManager page is open.

## Availability

SOLIDWORKS 2004 SP4, Revision Number 12.4

## Examples

- [Access Assembly (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Access_Assembly_Example_CPlusPlus_COM.htm)
- [Set All Assembly Components Lightweight or Resolved (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_All_Assembly_Components_Lightweight_or_Resolved_Example_VB.htm)
- [Set Fully Resolved Assembly to Lightweight (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Fully_Resolved_Assembly_to_Lightweight_Example_CSharp.htm)
- [Set Fully Resolved Assembly to Lightweight (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Fully_Resolved_Assembly_to_Lightweight_Example_VBNET.htm)
- [Set Fully Resolved Assembly to Lightweight (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Fully_Resolved_Assembly_to_Lightweight_Example_VB.htm)

## See Also

- `IAssemblyDoc.LightweightAllResolved`
- `IAssemblyDoc.SetComponentSuppression`
- `IComponent2.GetSuppression`
- `IComponent2.IsSuppressed`
- `IComponent2.IsHidden`
- `IAssemblyDoc.CompConfigProperties5`
