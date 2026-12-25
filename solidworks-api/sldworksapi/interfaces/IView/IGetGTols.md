---
type: method
interface: IView
member: IGetGTols
returns: Gtol
docset: sldworksapi
deprecated: false
since_version: 2009 SP1
categories: [drawings, ui]
---

# IView.IGetGTols

Gets all of the geometric tolerances on this drawing view.

## Signature

```csharp
Gtol IGetGTols(System.Int32 NumGTol)
```

## Parameters

- `NumGTol` (System.Int32): Total number of geometric tolerances on this drawing view.

## Return Value

- in-process, unmanaged C++: Pointer to an array of geometric tolerances
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Use this method to obtain the array of geometric tolerances all at once instead of calling IView::GetFirstGTOL and then repeatedly calling IGtol::GetNextGTOL to obtain the remaining geometric tolerances in the drawing view.

Before calling this method, call IView::GetGTolCount to get the value for numGTol.

## Availability

SOLIDWORKS 2009 SP1, Revision Number 17.1

## See Also

- `IView.GetGTols`
