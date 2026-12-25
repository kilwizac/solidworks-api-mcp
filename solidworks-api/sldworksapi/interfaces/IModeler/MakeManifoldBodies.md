---
type: method
interface: IModeler
member: MakeManifoldBodies
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
---

# IModeler.MakeManifoldBodies

Creates manifold bodies from the specified non-manifold body.

## Signature

```csharp
System.Object MakeManifoldBodies(Body2 NonManifoldIn)
```

## Parameters

- `NonManifoldIn` (Body2): Non-manifold bodies

## Return Value

Manifold bodies

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Create and Convert Non-manifold Bodies (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Convert_Non-manifold_Bodies_Example_CSharp.htm)
- [Create and Convert Non-manifold Bodies (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Convert_Non-manifold_Bodies_Example_VBNET.htm)
- [Create and Convert Non-manifold Bodies (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Convert_Non-manifold_Bodies_Example_VB.htm)

## See Also

- `IModeler.IMakeManifoldBodies`
- `IModeler.GeneralTopology`
