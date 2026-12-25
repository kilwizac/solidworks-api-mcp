---
type: method
interface: ISplineHandle
member: Select
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [selections, sketches]
---

# ISplineHandle.Select

Selects a spline handle.

## Signature

```csharp
System.Boolean Select(System.Boolean AppendFlag)
```

## Parameters

- `AppendFlag` (System.Boolean): True appends the spline handle to the selection list, false replaces the selection list with the spline handle

## Return Value

True if the spline handle is selected, false if not

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0
