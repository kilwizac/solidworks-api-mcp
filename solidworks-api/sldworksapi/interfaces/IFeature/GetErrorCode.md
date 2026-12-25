---
type: method
interface: IFeature
member: GetErrorCode
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [features]
---

# IFeature.GetErrorCode

Obsolete. Superseded by IFeature::GetErrorCode2.

## Signature

```csharp
System.Int32 GetErrorCode()
```

## Return Value

Feature error code as defined in swFeatureError_e

## Remarks

This method returns many of the errors indicated by the "What's Wrong" icon seen with an invalid feature in the FeatureManager design tree.

During feature creation, you can prevent the error dialog from appearing by using
IModelDoc2::ShowFeatureErrorDialog.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
