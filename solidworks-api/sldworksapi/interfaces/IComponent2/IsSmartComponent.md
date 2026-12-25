---
type: method
interface: IComponent2
member: IsSmartComponent
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [assemblies]
---

# IComponent2.IsSmartComponent

Gets whether this component is a Smart Component.

## Signature

```csharp
System.Boolean IsSmartComponent()
```

## Return Value

True if a Smart Component, false if not

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Activate Smart Features in an Assembly (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Activate_Smart_Features_in_an_Assembly_Example_CSharp.htm)
- [Activate Smart Features in an Assembly (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Activate_Smart_Features_in_an_Assembly_Example_VBNET.htm)
- [Activate Smart Features in an Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Activate_Smart_Features_in_an_Assembly_Example_VB.htm)

## See Also

- `IComponent2.GetSmartComponentData`
- `IComponent2.SetSmartComponentData`
- `ISmartComponentFeatureData`
- `IAssemblyDoc.CreateSmartComponent`
- `IAssemblyDoc.AddSmartComponent`
