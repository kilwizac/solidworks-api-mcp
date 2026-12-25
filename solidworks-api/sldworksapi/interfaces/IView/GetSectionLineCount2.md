---
type: method
interface: IView
member: GetSectionLineCount2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [drawings, ui]
---

# IView.GetSectionLineCount2

Gets the number of section lines in the view.

## Signature

```csharp
System.Int32 GetSectionLineCount2(out System.Int32 Size)
```

## Parameters

- `Size` (System.Int32): Size, which includes an extra double per section line containing the layer ID for the section line

## Return Value

Number of section lines in the view

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IView.GetSection`
- `IView.GetSectionLineInfo2`
- `IView.GetSectionLineStrings`
- `IView.IGetSection`
- `IView.IGetSectionLineInfo2`
- `IView.IGetSectionLineStrings`
- `IView.EnumSectionLines`
