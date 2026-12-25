---
type: method
interface: ISldWorks
member: GetImageSize
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [core, documents, ui]
---

# ISldWorks.GetImageSize

Gets:
- small, medium, and large image sizes suitable for the current DPI setting of the display device.
- default image size for the current DPI setting of the display device for images that are not based on the SOLIDWORKS icon size setting.

## Signature

```csharp
System.Int32 GetImageSize(out System.Int32 Small, out System.Int32 Medium, out System.Int32 Large)
```

## Parameters

- `Small` (System.Int32): Small image size suitable for the current DPI setting of the display device
- `Medium` (System.Int32): Medium image size suitable for the current DPI setting of the display device
- `Large` (System.Int32): Large image size suitable for the current DPI setting of the display device

## Return Value

Default image size for the current DPI setting of the display device for images that are not based on the SOLIDWORKS icon size setting as defined in swImageSizeToUse_e

## Remarks

You can use this method to determine the correct size for:
- buttons for your PropertyManager pages.
- icons for your macro features.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Create Flyouts in the CommandManager (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_CSharp.htm)
- [Create Flyouts in the CommandManager (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_VBNET.htm)

## See Also

- `ICommandGroup.IconList`
- `ICommandGroup.MainIconList`
- `ICommandManager.CreateFlyoutGroup2`
- `IFlyoutGroup.IconList`
- `IFlyoutGroup.MainIconList`
- `IFrame.AddMenuPopupIcon3`
- `IPropertyManagerPageBitmapButton.SetBitmapsByName3`
- `ISldWorks.AddMenuItem5`
- `ISldWorks.AddToolbar5`
- `ITaskpaneView.AddCustomButton2`
- `ISldWorks.CreateTaskpaneView3`
