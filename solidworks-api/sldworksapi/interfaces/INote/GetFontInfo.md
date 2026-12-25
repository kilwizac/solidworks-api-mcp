---
type: method
interface: INote
member: GetFontInfo
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# INote.GetFontInfo

Gets with the note's font information.

## Signature

```csharp
System.Object GetFontInfo()
```

## Return Value

Array of doubles containing the font information (see Remarks)

## Remarks

Currently this method returns only a line type index. See swLineTypes_e for line type index information.

## See Also

- `INote.IGetFontInfo`
- `INote.HasMultipleFonts`
- `INote.GetTextFontAtIndex`
