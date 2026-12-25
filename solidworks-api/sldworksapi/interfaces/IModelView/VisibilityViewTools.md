---
type: property
interface: IModelView
member: VisibilityViewTools
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: false
---

# IModelView.VisibilityViewTools

Gets or sets the visibility of the Heads-up View Toolbar for this model view.

## Signature

```csharp
System.Boolean VisibilityViewTools {get; set;}
```

## Return Value

True if the Heads-up View toolbar is visible, false if not

## Remarks

After setting this property to false, call IModelView::GraphicsRedraw or IModelView::IGraphicsRedraw to repaint the entire graphics window.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Example on the help page of IModelView.VisibilityViewTools](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IModelView~VisibilityViewTools.html)
