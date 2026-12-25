---
type: method
interface: IDrSection
member: GetLineInfo
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [drawings]
---

# IDrSection.GetLineInfo

Gets the vertices of the section line.

## Signature

```csharp
System.Object GetLineInfo()
```

## Return Value

Array (see Remarks)

## Remarks

This method returns an array that consists of several coordinate pairs. The number of coordinate pairs is determined by the number of line segments in the section line.

These values are the same as some of the information in the array returned by theIView::GetSectionLineInfo2. The line segment information in that array also contains the line style. The array returned by this method does not contain that information because it is a document-level setting, and cannot be controlled per section line. Use IModelDocExtension::GetUserPreferenceInteger or IModelDocExtension::SetUserPreferenceInteger with swLineFontSectionLineStyle to get or set that value.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IDrSection.SetLineInfo`
- `IDrSection.IGetLineInfo`
- `IView.GetSectionLines`
- `IView.EnumSectionLines`
- `IDrSection.IGetLineSegmentCount`
- `IView.GetSectionLineInfo2`
- `IView.IGetSectionLineInfo2`
