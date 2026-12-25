---
type: method
interface: IParagraphs
member: SetBulletsAndNumbering
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
---

# IParagraphs.SetBulletsAndNumbering

Sets the list properties of the current paragraph.

## Signature

```csharp
System.Boolean SetBulletsAndNumbering(System.Int32 ParagraphType, System.Int32 NumberingType, System.Int32 StartAt, System.Int32 Type, System.Int32 Format)
```

## Parameters

- `ParagraphType` (System.Int32): List type as defined in swParagraphType_e
- `NumberingType` (System.Int32): Numbering direction as defined in swNumberedListStartType_e; valid only if ParagraphType is swParagraphType_e.swParagraphNumbered
- `StartAt` (System.Int32): Letter or number starting this numbered list, depending on Type; valid only if ParagraphType is swParagraphType_e.swParagraphNumbered
- `Type` (System.Int32): Numbered list type as defined in swNumberedListType_e; valid only if ParagraphType is swParagraphType_e.swParagraphNumbered
- `Format` (System.Int32): Numbered list format as defined in swNumberingFormat_e; valid only if ParagraphType is swParagraphType_e.swParagraphNumbered

## Return Value

True if successful, false if not

## Remarks

Before calling this method, set the current paragraph using IParagraphs::CurrentParagraph.

After calling this method, call IParagraphs::UpdateParagraph to update the model.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IParagraphs.GetBulletsAndNumbering`
