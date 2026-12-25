---
type: method
interface: IModeler
member: GetManifoldBodiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
---

# IModeler.GetManifoldBodiesCount

Gets the number of manifold bodies created from the specified non-manifold body.

## Signature

```csharp
System.Int32 GetManifoldBodiesCount(Body2 NonManifoldIn)
```

## Parameters

- `NonManifoldIn` (Body2): Non-manifold body

## Return Value

Number of manifold bodies

## Remarks

Call this method before calling IModeler::IMakeManifoldBodies.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IModeler.GeneralTopology`
- `IModeler.MakeManifoldBodies`
