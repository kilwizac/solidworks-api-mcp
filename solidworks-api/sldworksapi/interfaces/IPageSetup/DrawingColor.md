---
type: property
interface: IPageSetup
member: DrawingColor
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP4
categories: [documents, drawings]
readonly: false
---

# IPageSetup.DrawingColor

Sets the color of the drawing for printing.

## Signature

```csharp
System.Int32 DrawingColor {get; set;}
```

## Return Value

Color of drawing for printing as defined in swPageSetupDrawingColor_e

## Remarks

This method can only be set with an application-level (IModelDocExtension::AppPageSetup) or document-level (IModelDoc2::PageSetup or IModelDoc2::IPageSetup) object. This method is not available at the sheet level.

## Availability

SOLIDWORKS 2008 SP4, Revision Number 17.0
