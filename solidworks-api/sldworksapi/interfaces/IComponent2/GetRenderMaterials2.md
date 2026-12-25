---
type: method
interface: IComponent2
member: GetRenderMaterials2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [assemblies]
---

# IComponent2.GetRenderMaterials2

Gets the appearances applied to this component in the specified display states.

## Signature

```csharp
System.Object GetRenderMaterials2(System.Int32 DisplayStateOption, System.Object DisplayStateNames)
```

## Parameters

- `DisplayStateOption` (System.Int32): Display states as defined in swDisplayStateOpts_e
- `DisplayStateNames` (System.Object): Array of display state names

## Return Value

Array of appearances

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `IComponent2.GetRenderMaterialsCount2`
