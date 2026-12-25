---
type: method
interface: IModelView
member: ZoomByFactor
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [ui]
---

# IModelView.ZoomByFactor

Modifies the zoom factor for the model view.

## Signature

```csharp
void ZoomByFactor(System.Double Factor)
```

## Parameters

- `Factor` (System.Double): Zoom factor

## Remarks

The zoom factor should be in the range 0.0 < factor < 2.0. For factor greater than 1, the model view is zoomed in, for factor less than 1 the model view is zoomed out.

## Examples

- [Access Assembly (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Access_Assembly_Example_CPlusPlus_COM.htm)
