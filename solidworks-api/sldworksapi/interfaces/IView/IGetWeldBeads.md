---
type: method
interface: IView
member: IGetWeldBeads
returns: WeldBead
docset: sldworksapi
deprecated: false
since_version: 2009 SP1
categories: [drawings, ui]
---

# IView.IGetWeldBeads

Gets all of the weld beads on this drawing view.

## Signature

```csharp
WeldBead IGetWeldBeads(System.Int32 NumWeldBead)
```

## Parameters

- `NumWeldBead` (System.Int32): Total number of weld beads on this drawing view

## Return Value

- in-process, unmanaged C++: Pointer to an array of weld beads
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Use this method to obtain the array of weld beads all at once instead of calling IView::GetFirstWeldBead and then repeatedly calling IWeldBead::GetNext to obtain the weld beads in the drawing view.

Before calling this method, call IView::GetWeldBeadCount to get the value for numWeldBead.

## Availability

SOLIDWORKS 2009 SP1, Revision Number 17.1

## See Also

- `IView.GetWeldBeads`
