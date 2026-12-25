---
type: method
interface: IView
member: IGetCenterLines
returns: Centerline
docset: sldworksapi
deprecated: false
since_version: 2009 SP1
categories: [drawings, ui]
---

# IView.IGetCenterLines

Gets all of the centerlines on this drawing view.

## Signature

```csharp
Centerline IGetCenterLines(System.Int32 NumCenterLine)
```

## Parameters

- `NumCenterLine` (System.Int32): Total number of centerlines on this drawing view

## Return Value

- in-process, unmanaged C++: Pointer to an array of centerlines
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Use this method to obtain the array of centerlines all at once instead of calling IView::GetFirstCenterLine and then repeatedly calling ICenterLine::GetNext to obtain the remaining centerlines on the drawing view.

Before calling this method, call IView::GetCenterLineCount to get the value for numCenterLine.

## Availability

SOLIDWORKS 2009 SP1, Revision Number 17.1

## See Also

- `IView.GetCenterLines`
