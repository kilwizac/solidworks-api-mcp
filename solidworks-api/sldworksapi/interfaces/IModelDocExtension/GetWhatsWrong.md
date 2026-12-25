---
type: method
interface: IModelDocExtension
member: GetWhatsWrong
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP3
categories: [core, ui]
---

# IModelDocExtension.GetWhatsWrong

Gets the What's Wrong dialog information for this model document.

## Signature

```csharp
System.Boolean GetWhatsWrong(out System.Object Features, out System.Object ErrorCodes, out System.Object Warnings)
```

## Parameters

- `Features` (System.Object): Array of features in the What's Wrong dialog
- `ErrorCodes` (System.Object): Array of error codes corresponding to the features in the What's Wrong dialog as defined in swFeatureError_e
- `Warnings` (System.Object): Array of Booleans corresponding to the features in the What's Wrong dialog indicating whether SOLIDWORKS detected a What's Wrong item as a warning; true if SOLIDWORKS detected a What's Wrong item as a warning, false if not

## Return Value

True if this method runs successfully, false if not

## Availability

SOLIDWORKS 2009 SP3, Revision Number 17.3

## Examples

- [Get What's Wrong (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_What's_Wrong_Example_CSharp.htm)
- [Get What's Wrong (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_What's_Wrong_Example_VBNET.htm)
- [Get What's Wrong (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_What's_Wrong_Example_VB.htm)

## See Also

- `IModelDocExtension.GetWhatsWrongCount`
- `IFeature.GetErrorCode2`
- `IMacroFeatureData.Provider`
