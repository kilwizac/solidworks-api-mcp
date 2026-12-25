---
type: method
interface: IModelView
member: GetBkgdImageDisplayAreaAspectRatio
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [ui]
---

# IModelView.GetBkgdImageDisplayAreaAspectRatio

Gets the aspect ratio (width/height) of the area of the window where the background image is displayed.

## Signature

```csharp
System.Double GetBkgdImageDisplayAreaAspectRatio()
```

## Return Value

Aspect ratio (width/height) of the area of the window where the background image is displayed, or -1 if there is no background image or if the image covers the entire window

## Remarks

For use with ray-trace rendering engines to match SOLIDWORKS' display.
