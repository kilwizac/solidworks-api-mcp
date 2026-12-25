---
type: method
interface: ISketchManager
member: ReverseEndPointTangent
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [sketches]
---

# ISketchManager.ReverseEndPointTangent

Reverses the end point tangent direction of splines and arcs.

## Signature

```csharp
System.Int32 ReverseEndPointTangent(System.Boolean ForceDeleteConstraints)
```

## Parameters

- `ForceDeleteConstraints` (System.Boolean): True to force the deletion of constraints, false to not

## Return Value

Result code as defined in swReverseEndPointTangentResult_e

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0
