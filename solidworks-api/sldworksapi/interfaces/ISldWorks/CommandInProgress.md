---
type: property
interface: ISldWorks
member: CommandInProgress
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP2
categories: [core, documents, ui]
readonly: false
---

# ISldWorks.CommandInProgress

Improves performance of out-of-process applications by informing SOLIDWORKS that a sequence of API calls will be made by the out-of-process application.

## Signature

```csharp
System.Boolean CommandInProgress {get; set;}
```

## Return Value

Set to True before calling the sequence of API calls, then set to false after calling the sequence of API calls

## Remarks

SOLIDWORKS then reduces the number of updates it makes during these calls. Use of this property only effects out-of-process applications.

## Availability

SOLIDWORKS 2006 SP2, Revision Number 14.2
