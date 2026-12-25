---
type: method
interface: ISldWorks
member: GetAddInObject
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# ISldWorks.GetAddInObject

Gets an add-in object for the specified SOLIDWORKS add-in.

## Signature

```csharp
System.Object GetAddInObject(System.String Clsid)
```

## Parameters

- `Clsid` (System.String): GUID or ProgID of the add-in as registered with SOLIDWORKS (see Remarks)

## Return Value

Your add-in object

## Remarks

To specify Clsid with:
- a ProgID, read Accessing SOLIDWORKS Add-in Objects.
- a GUID, use curly brackets as in "{GUID}", or the string is interpreted as a ProgID.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISldWorks.LoadAddIn`
- `ISldWorks.UnloadAddIn`
