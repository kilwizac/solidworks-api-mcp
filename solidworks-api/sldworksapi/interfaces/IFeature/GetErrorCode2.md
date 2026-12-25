---
type: method
interface: IFeature
member: GetErrorCode2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features]
---

# IFeature.GetErrorCode2

Gets the error code for this feature.

## Signature

```csharp
System.Int32 GetErrorCode2(out System.Boolean IsWarning)
```

## Parameters

- `IsWarning` (System.Boolean):

  True if the error is a warning, false if not

  NOTE: This parameter should only be examined if the return value is non-zero.

## Return Value

Feature error code as defined in swFeatureError_e

## Remarks

This method returns many of the errors indicated by the What's Wrong icon seen with an invalid feature in the FeatureManager design tree.

During feature creation, you can prevent the error dialog from appearing by using
IModelDoc2::ShowFeatureErrorDialog.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get Error Codes for Features (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Error_Codes_for_Features_Example_VB.htm)

## See Also

- `ISldWorks.AllowFailedFeatureCreation`
- `IModelDoc2.ShowFeatureErrorDialog`
- `IModelDocExtension.GetWhatsWrong`
- `IModelDocExtension.GetWhatsWrongCount`
