---
type: property
interface: ICommandGroup
member: IconList
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [ui]
readonly: false
---

# ICommandGroup.IconList

Gets or sets the paths for the icons for the toolbar buttons and separators for this CommandGroup.

## Signature

```csharp
System.Object IconList {get; set;}
```

## Return Value

Array of strings of the paths for the icons for the toolbar buttons and separators for this CommandGroup (see Remarks)

## Remarks

This property supports scaling for high resolution screens with high resolution operating system scaling options.

The array of strings of the paths to the image files can contain icons of the following sizes:
- 20 x 20 pixels
- 32 x 32 pixels
- 40 x 40 pixels
- 64 x 64 pixels
- 96 x 96 pixels
- 128 x128 pixels

Each image file (.bmp or .png) should contain all of the same-size icons for all of the buttons and separators for both parent and child toolbars. For example:

[Picture on the help page: ToolbarLarge.bmp]

Each icon strip should use a 256-color palette.

The order in which you specify the icons must be the same for this property and ICommandGroup::MainIconList. For example, if you specify an array of paths to 20 x 20 pixels, 32 x 32 pixels, and 40 x 40 pixels icons for this property, then you must specify an array of paths to 20 x 20 pixels, 32 x 32 pixels, and 40 x 40 pixels icons for ICommandGroup::MainIconList.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Create Flyouts in the CommandManager (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_CSharp.htm)
- [Create Flyouts in the CommandManager (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_VBNET.htm)

## See Also

- `ISldWorks.GetImageSize`
