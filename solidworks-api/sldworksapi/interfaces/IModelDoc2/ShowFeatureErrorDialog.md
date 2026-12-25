---
type: property
interface: IModelDoc2
member: ShowFeatureErrorDialog
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, features, ui]
readonly: false
---

# IModelDoc2.ShowFeatureErrorDialog

Gets or sets whether to display the feature error dialog.

## Signature

```csharp
System.Boolean ShowFeatureErrorDialog {get; set;}
```

## Return Value

True displays an error dialog, false does not

## Remarks

This property controls the display of error dialogs generated when an error occurs during a rebuild of a specific feature in the current SOLIDWORKS Design session. Use ISldWorks::GetUserPreferenceToggle or ISldWorks::SetUserPreferenceToggle to get or set swShowErrorsEveryRebuild, which controls the display of error dialogs generated when a rebuild warning error message is generated.

You can wrap the rebuild API call with the following code to suppress rebuild warning dialogs:

```
bValue = swApp.GetUserPreferenceToggle(swShowErrorsEveryRebuild)
swApp.SetUserPreferenceToggle swShowErrorsEveryRebuild, false
swModel.ForceRebuild3
swApp.SetUserPreferenceToggle swShowErrorsEveryRebuild, bValue
```

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.ForceRebuild3`
