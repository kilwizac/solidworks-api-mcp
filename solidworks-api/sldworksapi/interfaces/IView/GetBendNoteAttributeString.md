---
type: method
interface: IView
member: GetBendNoteAttributeString
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [drawings, ui]
---

# IView.GetBendNoteAttributeString

Gets the internal string that is used to format the text of the specified bend note attribute in this drawing view of a sheet metal part.

## Signature

```csharp
System.String GetBendNoteAttributeString(System.Int32 Attribute)
```

## Parameters

- `Attribute` (System.Int32): Bend note attribute as defined in swBendNoteAttribute_e

## Return Value

String that is used to format the bend note attribute

## Remarks

Call this method to specify the Format parameter of IView::SetBendNoteTextFormat.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## See Also

- `IView.GetBendNoteTextFormat`
- `IView.ShowSheetMetalBendNotes`
