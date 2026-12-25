---
type: method
interface: IDisplayDimension
member: SetLineFontExtensionThickness
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [dimensions]
---

# IDisplayDimension.SetLineFontExtensionThickness

Sets the thickness of the extension lines of this display dimension.

## Signature

```csharp
System.Boolean SetLineFontExtensionThickness(System.Boolean UseDoc, System.Int32 Style)
```

## Parameters

- `UseDoc` (System.Boolean):

  True uses the document setting for the thickness of extension lines, false uses the setting specified
  in Style
- `Style` (System.Int32): Extension line font thickness as defined in swLineWeights_e; valid only if UseDoc = false

## Return Value

True if the extension line font thickness is set, false if not

## Remarks

After calling this method, call IModelView::GraphicsRedraw to redraw the graphics window to see your changes.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## See Also

- `IDisplayDimension.SetLineFontExtensionStyle`
- `IDisplayDimension.ExtensionLineExtendsFromCenterOfSet`
- `IDisplayDimension.ExtensionLineSameAsLeaderStyle`
- `IDisplayDimension.ExtensionLineUseDocumentDisplay`
