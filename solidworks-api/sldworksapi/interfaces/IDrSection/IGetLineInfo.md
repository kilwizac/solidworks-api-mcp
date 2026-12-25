---
type: method
interface: IDrSection
member: IGetLineInfo
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [drawings]
---

# IDrSection.IGetLineInfo

Gets the vertices of the section line.

## Signature

```csharp
System.Double IGetLineInfo()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of doubles (see Remarks)

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

This method returns an array that consists of several coordinate pairs. The number of coordinate pairs is determined by the number of line segments in the section line.

Call DrSection::IGetLineSegmentCount and multiply that number by 6 to get the size for the array. Each coordinate pair consists of 6 doubles, the (X, Y, Z) coordinate of each end point of the segment.

These values are the same as some of the information in the array returned by theIView::IGetSectionLineInfo2. The line segment information in that array also contains the line style. The array returned by this method does not contain that information because it is a document-level setting, and cannot be controlled per section line. Use IModelDocExtension::GetUserPreferenceInteger or IModelDocExtension::SetUserPreferenceInteger with swLineFontSectionLineStyle to get or set that value.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IDrSection.GetLineInfo`
- `IDrSection.ISetLineInfo`
- `IDrSection.SetLineInfo`
- `IView.EnumSectionLines`
- `IView.GetSectionLines`
