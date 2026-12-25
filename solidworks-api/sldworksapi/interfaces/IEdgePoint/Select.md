---
type: method
interface: IEdgePoint
member: Select
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [documents, geometry, selections]
---

# IEdgePoint.Select

Selects a midpoint on an edge or an endpoint or midpoint on a reference curve.

## Signature

```csharp
System.Boolean Select(System.Boolean BAppend, System.Int32 SelMark)
```

## Parameters

- `BAppend` (System.Boolean): True to add this selection to the current selection, false to replace the current selection list with this selection
- `SelMark` (System.Int32): Selection mark to assign to this midpoint or endpoint

## Return Value

True if an endpoint or midpoint is selected, false if not

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0
