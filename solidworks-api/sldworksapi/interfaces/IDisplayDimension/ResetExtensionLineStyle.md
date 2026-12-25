---
type: method
interface: IDisplayDimension
member: ResetExtensionLineStyle
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [dimensions]
---

# IDisplayDimension.ResetExtensionLineStyle

Resets the style of the specified extension line.

## Signature

```csharp
System.Boolean ResetExtensionLineStyle(System.Int16 ExtIndex)
```

## Parameters

- `ExtIndex` (System.Int16): Index of extension line

## Return Value

True if successful, false if not

## Remarks

Call this method to reset the extension line style if you previously called IDisplayDimension::SetExtensionLineAsCenterline to set the extension line as a centerline. This method corresponds to the extension line's shortcut menu item Reset extension line style, which appears after you select the extension line's shortcut menu item Set extension line as centerline.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## See Also

- `IDisplayDimension.ExtensionLineExtendsFromCenterOfSet`
- `IDisplayDimension.ExtensionLineSameAsLeaderStyle`
- `IDisplayDimension.ExtensionLineUseDocumentDisplay`
