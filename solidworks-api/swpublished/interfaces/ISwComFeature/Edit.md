---
type: method
interface: ISwComFeature
member: Edit
returns: System.Object
docset: swpublished
deprecated: false
since_version: 2003 SP0
categories: [documents, features]
---

# ISwComFeature.Edit

Allows you to edit the definition of a macro feature created using COM.

## Signature

```csharp
System.Object Edit(System.Object app, System.Object modelDoc, System.Object feature)
```

## Parameters

- `app` (System.Object): SOLIDWORKS application
- `modelDoc` (System.Object): SOLIDWORKS document in which the macro feature appears
- `feature` (System.Object): Macro feature whose definition you want to edit

## Return Value

True if editing the definition of the macro feature is successful, false if not

## Remarks

This method is required. See Exposed COM DLL or Executable and Macro Features and Overview of Macro Features for more information.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IFeatureManager.InsertSecurityNote`
