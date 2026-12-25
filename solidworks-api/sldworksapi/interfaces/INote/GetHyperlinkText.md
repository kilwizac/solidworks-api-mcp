---
type: method
interface: INote
member: GetHyperlinkText
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 1998Plus
categories: [dimensions]
---

# INote.GetHyperlinkText

Gets the hyperlink in a note.

## Signature

```csharp
System.String GetHyperlinkText()
```

## Return Value

Hyperlink text

## Remarks

You can create an embedded hyperlink on a note by using INote::SetHyperlinkText or by using the hyperlink button on the note creation dialog.

This command first looks for an embedded hyperlink on the note and returns the text used to take the user to that document, which can be on the internet (a URL address is returned) or on your local network or hard drive (a pathname is returned). If the pathname was specified as a relative pathname, then the full pathname is returned.

If an embedded hyperlink does not exist, the note's text is searched for a hyperlink explicitly entered as part of the note text. This could be a URL address (a text string beginning with http://) or a file address (a text string beginning with file://).

If no hyperlink is found, either embedded or explicitly entered within the note text, an empty string is returned.

## Availability

SOLIDWORKS 98Plus, datecode 1998319

## Examples

- [Remove Hyperlink From Note in Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Remove_Hyperlink_from_Note_in_Drawing_Example_VB.htm)

## See Also

- `INote.SetHyperlinkText`
