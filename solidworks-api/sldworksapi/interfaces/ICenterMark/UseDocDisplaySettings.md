---
type: property
interface: ICenterMark
member: UseDocDisplaySettings
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [dimensions]
readonly: false
---

# ICenterMark.UseDocDisplaySettings

Gets or sets whether to use the document defaults for this center mark's display settings.

## Signature

```csharp
System.Boolean UseDocDisplaySettings {get; set;}
```

## Return Value

True uses the document defaults, false does not

## Remarks

You can use the following user-preference methods to get or set these document defaults:
- IModelDocExtension::SetUserPreferenceToggle or IModelDocExtension::GetUserPreferenceToggle - swDetailingCenterMarkShowLines, swDetailingNoOptionSpecified
- IModelDocExtension::SetUserPreferenceDouble or IModelDocExtension::GetUserPreferenceDouble - swDetailingCenterMarkSize, swDetailingNoOptionSpecified

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## Examples

- [List Center Marks in Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/List_Center_Marks_in_Drawing_Example_VB.htm)
