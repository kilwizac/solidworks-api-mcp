---
type: method
interface: IDatumTag
member: GetDisplayStyle
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP4
categories: [dimensions]
---

# IDatumTag.GetDisplayStyle

Gets the display style of this datum tag.

## Signature

```csharp
System.Int32 GetDisplayStyle()
```

## Return Value

Display style as defined in swDatumDisplayType_e (see Remarks)

## Remarks

This method does not return swDatumDisplayType_Default if the datum tag is set to use the document default setting. Instead, either swDatumDisplayType_Roundgb or swDatumDisplayType_Square is returned.

## Availability

SOLIDWORKS 2006 SP4, Revision Number 14.4

## See Also

- `IDatumTag.GetUseDocDisplayStyle`
- `IDatumTag.SetDisplayStyle`
