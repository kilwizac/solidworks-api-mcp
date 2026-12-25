---
type: method
interface: IDrSection
member: GetTextInfo
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [drawings]
---

# IDrSection.GetTextInfo

Gets the location of the section line text.

## Signature

```csharp
System.Object GetTextInfo()
```

## Return Value

Array (see Remarks)

## Remarks

The section line in a drawing view usually has a piece of text near each end of the line, typically the section view label (IDrSection::GetLabel). The array returned by this method consists of 6 doubles, the (X, Y, Z) origin of one text followed by the (X, Y, Z) origin of the other text. The origin is the upper-left corner of the text.

These values are the same as some of the information in the array returned by IView::GetSectionLineInfo2. The text information in that array also contains the text height. This method returns an array that does not include that information, but you can get it using IDrSection::GetTextFormat and ITextFormat::CharHeight.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IDrSection.IGetTextInfo`
