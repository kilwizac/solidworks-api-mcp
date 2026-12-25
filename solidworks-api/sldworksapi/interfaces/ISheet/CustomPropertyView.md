---
type: property
interface: ISheet
member: CustomPropertyView
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP5
categories: [drawings, ui]
readonly: false
---

# ISheet.CustomPropertyView

Gets or sets the drawing view to use to set the custom information for this drawing sheet.

## Signature

```csharp
System.String CustomPropertyView {get; set;}
```

## Return Value

Name of the drawing view from which to get the custom information

## Remarks

You can also use IDrawingDoc::SetupSheet4 to set the name of the drawing view to use to set the custom information for this drawing sheet.

## Availability

SOLIDWORKS 2001Plus SP5, Revision Number 10.5
