---
type: method
interface: IBody2
member: ResetEdgeTolerances
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents, geometry]
---

# IBody2.ResetEdgeTolerances

Resets the tolerance on all edges of this body.

## Signature

```csharp
void ResetEdgeTolerances()
```

## Remarks

Use this method if IBody2::Operations2 or IBody2::IOperations2 returns a non-manifold error. Then use IBody2::Operations2 or IBody2::IOperations2 again after using this method.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15
