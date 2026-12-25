---
type: method
interface: IComponent2
member: IsRoot
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [assemblies]
---

# IComponent2.IsRoot

Gets whether this component is the root component.

## Signature

```csharp
System.Boolean IsRoot()
```

## Return Value

True if this component is the root component, false if not

## Remarks

The root component is located at the top of the FeatureManager design tree in an assembly.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Open Assembly in Large Design Review Mode (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_in_Large_Design_Review_Mode_Example_VB.htm)
- [Open Assembly in Large Design Review Mode (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_in_Large_Design_Review_Mode_Example_VBNET.htm)
- [Open Assembly in Large Design Review Mode (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_in_Large_Design_Review_Mode_Example_CSharp.htm)

## See Also

- `IComponent2.GetModelDoc2`
