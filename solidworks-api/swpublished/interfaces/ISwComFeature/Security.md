---
type: method
interface: ISwComFeature
member: Security
returns: System.Object
docset: swpublished
deprecated: false
since_version: 2003 SP0
categories: [documents, features]
---

# ISwComFeature.Security

Allows you to specify whether instances of the macro feature created using COM can be rolled back, edited, suppressed, replaced, or deleted from the model.

## Signature

```csharp
System.Object Security(System.Object app, System.Object modelDoc, System.Object feature)
```

## Parameters

- `app` (System.Object): SOLIDWORKS application
- `modelDoc` (System.Object): SOLIDWORKS document in which the macro feature appears
- `feature` (System.Object): Macro feature whose security you want to set

## Return Value

Value or combination of values as defined by swMacroFeatureSecurityOptions_e

## Remarks

This method also allows you to display a note associated with the macro feature to the end user. This method is required for COM-based macro features. See Overview of Macro Features for more information.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0
