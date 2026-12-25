---
type: property
interface: INote
member: HasMultipleFonts
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [dimensions]
readonly: true
---

# INote.HasMultipleFonts

Gets whether a note contains multiple fonts.

## Signature

```csharp
System.Boolean HasMultipleFonts {get;}
```

## Return Value

True if the note contains multiple fonts, false if not

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Get Whether Note Contains Rich Embedded Text (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Note_Contains_Rich-embedded_Text_Example_VB.htm)

## See Also

- `INote.GetFontInfo`
- `INote.IGetFontInfo`
- `INote.GetTextFontAtIndex`
