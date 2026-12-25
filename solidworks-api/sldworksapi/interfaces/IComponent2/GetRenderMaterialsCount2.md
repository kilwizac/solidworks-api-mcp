---
type: method
interface: IComponent2
member: GetRenderMaterialsCount2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [assemblies]
---

# IComponent2.GetRenderMaterialsCount2

Gets the number of appearances applied to this component in the specified display states.

## Signature

```csharp
System.Int32 GetRenderMaterialsCount2(System.Int32 DisplayStateOption, System.Object DisplayStateNames)
```

## Parameters

- `DisplayStateOption` (System.Int32): Display states as defined in swDisplayStateOpts_e
- `DisplayStateNames` (System.Object): Array of display state names

## Return Value

Number of appearances

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `IComponent2.GetRenderMaterials2`
