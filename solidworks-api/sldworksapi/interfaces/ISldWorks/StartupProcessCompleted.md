---
type: property
interface: ISldWorks
member: StartupProcessCompleted
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [core, documents, ui]
readonly: true
---

# ISldWorks.StartupProcessCompleted

Gets whether the SOLIDWORKS startup process, including loading all startup add-ins, has completed.

## Signature

```csharp
System.Boolean StartupProcessCompleted {get;}
```

## Return Value

True if the SOLIDWORKS startup process, including loading all startup add-ins, has completed, false if not (see Remarks)

## Remarks

Use this property in out-of-process add-in applications to ensure that SOLIDWORKS, including loading all startup add-ins, is ready to receive additional API calls. For example, call this property before calling ISldWorks::OpenDoc6 in an out-of-process add-in application.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0
