---
type: method
interface: IView
member: IGetBendLines
returns: SketchSegment
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [drawings, ui]
---

# IView.IGetBendLines

Gets the bendlines in a flat-pattern drawing view.

## Signature

```csharp
SketchSegment IGetBendLines(System.Int32 NumberOfBendLine)
```

## Parameters

- `NumberOfBendLine` (System.Int32): Number of bendlines in a flat-pattern drawing view

## Return Value

- in-process, unmanaged C++: Pointer to an array of bendlines in a flat-pattern view

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IView::GetBendLineCount to get NumberOfBendLine.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `IView.GetBendLines`
- `ISketchSegment.IsBendLine`
