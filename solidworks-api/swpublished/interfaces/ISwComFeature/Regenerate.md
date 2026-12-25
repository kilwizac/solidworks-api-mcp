---
type: method
interface: ISwComFeature
member: Regenerate
returns: System.Object
docset: swpublished
deprecated: false
since_version: 2003 SP0
categories: [documents, features]
---

# ISwComFeature.Regenerate

Allows you to rebuild a macro feature created using COM.

## Signature

```csharp
System.Object Regenerate(System.Object app, System.Object modelDoc, System.Object feature)
```

## Parameters

- `app` (System.Object): SOLIDWORKS application
- `modelDoc` (System.Object): SOLIDWORKS document in which the macro appears
- `feature` (System.Object): Macro feature that you want to rebuild

## Return Value

Any one of the following values:
- True if the rebuild is successful (independent and modify)
- False if the rebuild failed
- String, as displayed in an error message to the user (see Remarks)
- Body, if a body was created

## Remarks

This method is required.

Examples of string return values:
- VBA
  swmRebuild = "Macro feature output error message"
- C++ COM
  CComBSTR bMsg = _T("Macro feature output error message");
  _variant_t vBSTRRet = bMsg;
  *retval = vBSTRRet;
- C#
  functionReturnValue = "Macro feature output error message";
  return functionReturnValue;
- VB.NET
  Regenerate = "Macro feature output error message"

See Exposed COM DLL or Executable and Macro Features and Overview of Macro Features for more information.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0
